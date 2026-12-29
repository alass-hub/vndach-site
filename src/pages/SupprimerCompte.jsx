import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL, API_CONFIGURED } from '../config';

/**
 * Suppression de compte depuis le web.
 *
 * Exigence Google Play : l'utilisateur doit pouvoir demander la suppression de
 * son compte et de ses données depuis une adresse publique, sans installer
 * l'application. Le parcours reprend celui de DeleteAccountScreen, précédé
 * d'une connexion qui fournit le jeton.
 *
 * Le jeton ne quitte jamais la mémoire : ni localStorage, ni sessionStorage,
 * ni cookie. Fermer l'onglet met fin à la session. Sur un poste partagé —
 * cybercafé, téléphone prêté — c'est la seule garantie qui tienne.
 *
 * Aucune lecture de window, document ou localStorage pendant le rendu : cette
 * page est prérendue par scripts/prerender.mjs, qui s'exécute dans Node.
 */

const LONGUEUR_CODE = 6;

/**
 * POST JSON tolérant aux réponses qui n'en sont pas.
 *
 * Le backend peut répondre un corps vide avec un code 500 — c'est arrivé sur
 * delete_post.php, où un rollBack() hors transaction coupait l'exécution avant
 * le moindre octet de JSON. `reponse.json()` lève alors une exception de
 * syntaxe, et l'utilisateur voit « Échec » sans savoir pourquoi. On lit donc le
 * texte d'abord, et on distingue « pas de JSON » de « erreur réseau ».
 */
async function postJson(chemin, { body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const reponse = await fetch(`${API_URL}/${chemin}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body || {}),
  });

  const texte = await reponse.text();
  let data = null;
  if (texte) {
    try {
      data = JSON.parse(texte);
    } catch {
      data = null;
    }
  }

  return { statut: reponse.status, data };
}

const messageTechnique = (statut) =>
  `Le serveur a répondu sans contenu exploitable (HTTP ${statut}). Réessayez dans quelques minutes ; si cela persiste, écrivez à support@vndach.com.`;

export default function SupprimerCompte() {
  const [etape, setEtape] = useState('connexion'); // connexion | explication | code | termine

  const [identifiant, setIdentifiant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [token, setToken] = useState(null);

  const [obstacles, setObstacles] = useState([]);
  const [emailMasque, setEmailMasque] = useState('');
  const [chiffres, setChiffres] = useState(Array(LONGUEUR_CODE).fill(''));
  const [attente, setAttente] = useState(0);

  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const champs = useRef([]);
  const enCours = useRef(false);

  useEffect(() => {
    document.title = 'Supprimer mon compte — Vndach';
    window.scrollTo(0, 0);
  }, []);

  /* Compte à rebours avant un nouvel envoi du code. */
  useEffect(() => {
    if (attente <= 0) return undefined;
    const id = setInterval(() => setAttente((v) => (v <= 1 ? 0 : v - 1)), 1000);
    return () => clearInterval(id);
  }, [attente]);

  /* ---------------------------------------------------------------- */
  /* Étape 1 — connexion                                               */
  /* ---------------------------------------------------------------- */

  const seConnecter = async (e) => {
    e.preventDefault();
    if (enCours.current) return;

    if (!identifiant.trim() || !motDePasse) {
      setErreur('Renseignez votre e-mail ou votre numéro, et votre mot de passe.');
      return;
    }

    enCours.current = true;
    setChargement(true);
    setErreur('');

    try {
      const { statut, data } = await postJson('login.php', {
        body: { identifier: identifiant.trim(), password: motDePasse },
      });

      if (data?.success && data.token) {
        setToken(data.token);
        setMotDePasse('');
        setEtape('explication');
        return;
      }

      if (!data) {
        setErreur(messageTechnique(statut));
        return;
      }

      setErreur(data.message || 'Identifiants incorrects.');
    } catch {
      setErreur("Impossible de joindre le serveur. Vérifiez votre connexion, puis réessayez.");
    } finally {
      setChargement(false);
      enCours.current = false;
    }
  };

  /* ---------------------------------------------------------------- */
  /* Étape 2 — demander le code                                        */
  /* ---------------------------------------------------------------- */

  const demanderCode = async () => {
    if (enCours.current) return;
    enCours.current = true;
    setChargement(true);
    setObstacles([]);
    setErreur('');

    try {
      const { statut, data } = await postJson('request_account_deletion.php', { token });

      if (data?.deja_supprime) {
        setEtape('termine');
        return;
      }

      if (data?.success) {
        setEmailMasque(data.email || '');
        setAttente(120);
        setChiffres(Array(LONGUEUR_CODE).fill(''));
        setEtape('code');
        setTimeout(() => champs.current[0]?.focus(), 150);
        return;
      }

      if (data?.code === 'obstacles' && Array.isArray(data.obstacles)) {
        setObstacles(data.obstacles);
        return;
      }

      if (data?.code === 'trop_tot' && data.retry_after) {
        setAttente(data.retry_after);
        setEtape('code');
        return;
      }

      if (!data) {
        setErreur(messageTechnique(statut));
        return;
      }

      setErreur(data.message || 'Réessayez dans quelques minutes.');
    } catch {
      setErreur("Impossible de joindre le serveur. Vérifiez votre connexion, puis réessayez.");
    } finally {
      setChargement(false);
      enCours.current = false;
    }
  };

  /* ---------------------------------------------------------------- */
  /* Étape 3 — saisie et confirmation                                  */
  /* ---------------------------------------------------------------- */

  const saisir = (valeur, index) => {
    const propre = (valeur || '').replace(/\D/g, '');
    setErreur('');

    /* Collage : on répartit les chiffres sur les cases à partir de celle-ci.
       Sans cela, coller « 482917 » ne remplit que la première. */
    if (propre.length > 1) {
      const suivant = [...chiffres];
      for (let i = 0; i < propre.length && index + i < LONGUEUR_CODE; i += 1) {
        suivant[index + i] = propre[i];
      }
      setChiffres(suivant);
      champs.current[Math.min(index + propre.length, LONGUEUR_CODE - 1)]?.focus();
      return;
    }

    const suivant = [...chiffres];
    suivant[index] = propre;
    setChiffres(suivant);
    if (propre && index < LONGUEUR_CODE - 1) champs.current[index + 1]?.focus();
  };

  const retourArriere = (e, index) => {
    if (e.key === 'Backspace' && !chiffres[index] && index > 0) {
      champs.current[index - 1]?.focus();
    }
  };

  const confirmer = async (e) => {
    e.preventDefault();
    const code = chiffres.join('');
    if (code.length !== LONGUEUR_CODE || enCours.current) return;

    enCours.current = true;
    setChargement(true);
    setErreur('');

    try {
      const { statut, data } = await postJson('confirm_account_deletion.php', {
        token,
        body: { code },
      });

      if (data?.success || data?.deja_supprime) {
        setToken(null);
        setEtape('termine');
        return;
      }

      if (data?.code === 'obstacles' && Array.isArray(data.obstacles)) {
        setObstacles(data.obstacles);
        setEtape('explication');
        return;
      }

      if (!data) {
        setErreur(messageTechnique(statut));
        return;
      }

      setChiffres(Array(LONGUEUR_CODE).fill(''));
      champs.current[0]?.focus();
      setErreur(data.message || 'Code incorrect.');
    } catch {
      setErreur("Impossible de joindre le serveur. Vérifiez votre connexion, puis réessayez.");
    } finally {
      setChargement(false);
      enCours.current = false;
    }
  };

  /* ---------------------------------------------------------------- */

  const codeComplet = chiffres.every((c) => c !== '');

  return (
    <>
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <div className="wrap">
          <Link to="/">Accueil</Link>
          <span aria-hidden="true"> › </span>
          <span>Supprimer mon compte</span>
        </div>
      </nav>

      <section className="section">
        <div className="wrap">
          <div className="doc-body">
            <h1 className="doc-title">Supprimer mon compte et mes données</h1>
            <p className="doc-summary">
              Cette page permet de supprimer définitivement votre compte Vndach
              et les données qui s'y rattachent, sans installer l'application.
              Vous devez d'abord vous identifier, puis confirmer avec un code
              envoyé à votre adresse e-mail.
            </p>

            {!API_CONFIGURED && (
              <div className="warning">
                <strong>Page non configurée</strong>
                L'adresse du serveur n'est pas renseignée (VITE_API_URL). La
                suppression ne peut pas être demandée depuis cette page pour le
                moment. Écrivez à support@vndach.com en précisant le pseudonyme
                ou le numéro de téléphone associé au compte.
              </div>
            )}

            {/* ------------------------------------------------ données */}

            <h2>Ce qui est supprimé</h2>
            <ul>
              <li>Vos annonces, publications, mivi, événements et recrutements</li>
              <li>Vos stories, y compris celles encore en ligne</li>
              <li>Vos abonnés et vos abonnements</li>
              <li>Votre photo, votre biographie et votre adresse</li>
              <li>Votre adresse e-mail et votre numéro de téléphone</li>
              <li>Vos sessions : vous êtes déconnecté de tous vos appareils</li>
            </ul>

            <h2>Ce qui est conservé</h2>
            <ul>
              <li>
                Les messages que vous avez envoyés à d'autres personnes, sans
                votre nom : ils appartiennent aussi à leurs destinataires
              </li>
              <li>
                Les journaux techniques de connexion, pendant douze mois, pour
                la sécurité de la plateforme
              </li>
              <li>
                Les éléments liés à un signalement vous concernant, pendant
                douze mois
              </li>
            </ul>
            <p className="muted">
              Les détails et les durées figurent dans la{' '}
              <Link to="/confidentialite/">politique de confidentialité</Link>.
              Vndach ne traitant aucun paiement, aucune donnée bancaire n'est
              collectée ni conservée.
            </p>

            <div className="warning">
              <strong>Action définitive</strong>
              La suppression est immédiate et aucune restauration n'est
              possible. Votre adresse e-mail et votre numéro redeviennent
              libres : vous pourrez créer un nouveau compte avec, mais il
              repartira de zéro.
            </div>

            {/* ------------------------------------------------ étapes */}

            {etape === 'connexion' && (
              <>
                <h2>1. Identifiez-vous</h2>
                <p>
                  Pour éviter qu'un tiers ne supprime votre compte, nous devons
                  vérifier que vous en êtes bien le titulaire.
                </p>

                <form className="form" onSubmit={seConnecter}>
                  <div className="field">
                    <label htmlFor="identifiant">E-mail ou numéro de téléphone</label>
                    <input
                      id="identifiant"
                      type="text"
                      value={identifiant}
                      onChange={(e) => setIdentifiant(e.target.value)}
                      autoComplete="username"
                      autoCapitalize="none"
                      spellCheck="false"
                      disabled={chargement || !API_CONFIGURED}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="motdepasse">Mot de passe</label>
                    <input
                      id="motdepasse"
                      type="password"
                      value={motDePasse}
                      onChange={(e) => setMotDePasse(e.target.value)}
                      autoComplete="current-password"
                      disabled={chargement || !API_CONFIGURED}
                      required
                    />
                  </div>

                  {!!erreur && <p className="form-error" role="alert">{erreur}</p>}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={chargement || !API_CONFIGURED}
                  >
                    {chargement ? 'Vérification…' : 'Se connecter'}
                  </button>
                </form>

                <div className="note">
                  <strong>Vous vous connectez avec Google ou Apple</strong>
                  Votre compte n'a pas de mot de passe, la connexion ci-dessus
                  ne fonctionnera donc pas. Écrivez à support@vndach.com depuis
                  l'adresse e-mail de votre compte, avec pour objet
                  « Suppression de compte ». Votre demande est traitée sous
                  trente jours. Vous pouvez aussi supprimer le compte
                  directement dans l'application : Profil → Paramètres →
                  Sécurité → Supprimer mon compte.
                </div>
              </>
            )}

            {etape === 'explication' && (
              <>
                <h2>2. Confirmez la demande</h2>

                {obstacles.length > 0 ? (
                  <>
                    <p>
                      La suppression est bloquée tant que les points suivants ne
                      sont pas réglés :
                    </p>
                    {obstacles.map((o, i) => (
                      <div className="warning" key={o.code || i}>
                        <strong>À régler</strong>
                        {o.message}
                      </div>
                    ))}
                    <p className="muted">
                      Ces points se règlent depuis l'application. Revenez ensuite
                      sur cette page, ou terminez la suppression directement dans
                      l'application.
                    </p>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={demanderCode}
                      disabled={chargement}
                    >
                      {chargement ? 'Vérification…' : 'Vérifier à nouveau'}
                    </button>
                  </>
                ) : (
                  <>
                    <p>
                      Nous envoyons un code à six chiffres à l'adresse e-mail de
                      votre compte. Il est valable quinze minutes. La saisie de
                      ce code déclenche la suppression immédiate.
                    </p>
                    {!!erreur && <p className="form-error" role="alert">{erreur}</p>}
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={demanderCode}
                      disabled={chargement}
                    >
                      {chargement ? 'Envoi…' : 'Recevoir le code par e-mail'}
                    </button>
                  </>
                )}
              </>
            )}

            {etape === 'code' && (
              <>
                <h2>3. Saisissez le code</h2>
                <p>
                  {emailMasque
                    ? `Envoyé à ${emailMasque}.`
                    : 'Envoyé à l\'adresse e-mail de votre compte.'}{' '}
                  Pensez à regarder dans les indésirables.
                </p>

                <form className="form" onSubmit={confirmer}>
                  <div className="code-cases">
                    {chiffres.map((c, i) => (
                      <input
                        key={i}
                        ref={(r) => { champs.current[i] = r; }}
                        className={`code-case${c !== '' ? ' code-case-remplie' : ''}`}
                        value={c}
                        onChange={(e) => saisir(e.target.value, i)}
                        onKeyDown={(e) => retourArriere(e, i)}
                        inputMode="numeric"
                        maxLength={LONGUEUR_CODE}
                        autoComplete={i === 0 ? 'one-time-code' : 'off'}
                        aria-label={`Chiffre ${i + 1} sur ${LONGUEUR_CODE}`}
                        disabled={chargement}
                      />
                    ))}
                  </div>

                  {!!erreur && <p className="form-error" role="alert">{erreur}</p>}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!codeComplet || chargement}
                  >
                    {chargement ? 'Suppression…' : 'Supprimer définitivement'}
                  </button>
                </form>

                <p className="muted">
                  <button
                    type="button"
                    className="lien-bouton"
                    onClick={demanderCode}
                    disabled={attente > 0 || chargement}
                  >
                    {attente > 0
                      ? `Renvoyer le code dans ${attente} s`
                      : 'Renvoyer le code'}
                  </button>
                </p>
              </>
            )}

            {etape === 'termine' && (
              <>
                <h2>Compte supprimé</h2>
                <div className="note">
                  <strong>C'est fait</strong>
                  Votre compte et les données associées ont été supprimés. Vous
                  êtes déconnecté de tous vos appareils. Si vous avez encore
                  l'application installée, vous pouvez la désinstaller.
                </div>
                <p>
                  Une question sur les données conservées ? Écrivez à
                  security@vndach.com.
                </p>
                <p>
                  <Link className="btn btn-ghost" to="/">Retour à l'accueil</Link>
                </p>
              </>
            )}

            {/* ------------------------------------------------ autre voie */}

            {etape !== 'termine' && (
              <>
                <h2>Autres façons de demander la suppression</h2>
                <ul>
                  <li>
                    <strong>Dans l'application</strong> — Profil → Paramètres →
                    Sécurité → Supprimer mon compte. Le parcours est identique.
                  </li>
                  <li>
                    <strong>Par e-mail</strong> — écrivez à support@vndach.com
                    depuis l'adresse associée au compte, avec pour objet
                    « Suppression de compte ». Précisez votre pseudonyme ou le
                    numéro de téléphone du compte : sans cette information, la
                    demande ne peut pas être rattachée. Réponse sous trente
                    jours.
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
