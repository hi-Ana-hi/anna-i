// Personvernerklæring (GDPR). Oppdater «updated» når teksten endres.
// Lenker i teksten skrives som HTML.

const email = 'johnsenanahi@gmail.com';
const mail = `<a href="mailto:${email}">${email}</a>`;
const dt = '<a href="https://www.datatilsynet.no" target="_blank" rel="noopener">Datatilsynet</a>';

module.exports = {
  no: {
    updated: 'Sist oppdatert 29. november 2026',
    lead: 'Her forklarer jeg hvilke personopplysninger som behandles når du besøker anna-i.no, og hvilke rettigheter du har.',
    sections: [
      { heading: 'Hvem er ansvarlig', body: [
        `Behandlingsansvarlig er Anahí Sucarrat Johnsen, Oslo. Du når meg på ${mail}.`,
      ] },
      { heading: 'Ingen informasjonskapsler eller sporing', body: [
        'Nettsiden bruker ikke informasjonskapsler (cookies), analyseverktøy, annonser eller sporing. Skrifter og bilder lastes fra nettsidens egen server, også bildene fra Instagram.',
      ] },
      { heading: 'Kontaktskjemaet', body: [
        'Når du sender en melding gjennom skjemaet, behandles navnet ditt, e-postadressen din og meldingen. Opplysningene brukes bare til å svare deg.',
        'Meldingen sendes via tjenesten Formspree (Formspree Inc., USA) til min e-post hos Google (Gmail). Behandlingsgrunnlaget er min berettigede interesse i å svare på henvendelser, eller at du ønsker å inngå en avtale med meg (GDPR art. 6 nr. 1 bokstav f og b).',
        'Siden Formspree og Google holder til i USA, kan opplysningene overføres dit. Overføringen skjer med grunnlag i EU–US Data Privacy Framework eller EUs standardavtaler.',
        'Jeg tar vare på meldingen så lenge det trengs for å følge opp henvendelsen, og sletter den deretter.',
      ] },
      { heading: 'Drift og sikkerhet', body: [
        'Nettsiden driftes hos Render (Render Services Inc., USA). Som alle nettsider registrerer serveren tekniske opplysninger, som IP-adresse og tidspunkt, for å kunne levere siden og beskytte den mot misbruk. For å stoppe søppelpost husker serveren IP-adressen til den som sender skjemaet i opptil én time.',
      ] },
      { heading: 'Videoer fra YouTube', body: [
        'Videoene på siden er fra YouTube (Google). Ingenting lastes fra YouTube før du selv trykker på en video. Da spilles den av i YouTubes personvernvennlige modus (youtube-nocookie.com), og Google mottar opplysninger etter sine egne vilkår.',
      ] },
      { heading: 'Lenker til andre nettsider', body: [
        'Siden lenker til blant annet Instagram, Artesana og Studio T. Når du følger en lenke, gjelder den andre nettsidens personvernregler.',
      ] },
      { heading: 'Dine rettigheter', body: [
        `Du har rett til innsyn i opplysningene jeg har om deg, og til å få dem rettet eller slettet. Du kan også be om begrenset behandling, protestere mot behandlingen og be om å få opplysningene utlevert (dataportabilitet). Skriv til ${mail}.`,
        `Mener du at jeg behandler personopplysninger i strid med regelverket, kan du klage til ${dt}.`,
      ] },
    ],
  },

  en: {
    updated: 'Last updated 29 November 2026',
    lead: 'This page explains what personal data is processed when you visit anna-i.no, and what rights you have.',
    sections: [
      { heading: 'Who is responsible', body: [
        `The data controller is Anahí Sucarrat Johnsen, Oslo, Norway. You can reach me at ${mail}.`,
      ] },
      { heading: 'No cookies or tracking', body: [
        'This website does not use cookies, analytics, advertising or tracking. Fonts and images are loaded from the website’s own server, including the images from Instagram.',
      ] },
      { heading: 'The contact form', body: [
        'When you send a message through the form, your name, email address and message are processed. This information is only used to reply to you.',
        'The message is sent via the service Formspree (Formspree Inc., USA) to my email at Google (Gmail). The legal basis is my legitimate interest in answering enquiries, or your wish to enter into an agreement with me (GDPR Art. 6(1)(f) and (b)).',
        'Since Formspree and Google are based in the USA, the information may be transferred there. Such transfers are based on the EU–US Data Privacy Framework or the EU Standard Contractual Clauses.',
        'I keep the message for as long as needed to follow up on your enquiry, and delete it afterwards.',
      ] },
      { heading: 'Hosting and security', body: [
        'The website is hosted by Render (Render Services Inc., USA). Like all websites, the server records technical information, such as IP address and time, in order to deliver the site and protect it from misuse. To stop spam, the server remembers the IP address of anyone who sends the form for up to one hour.',
      ] },
      { heading: 'Videos from YouTube', body: [
        'The videos on this site are hosted on YouTube (Google). Nothing is loaded from YouTube until you click a video yourself. It then plays in YouTube’s privacy-enhanced mode (youtube-nocookie.com), and Google receives information under its own terms.',
      ] },
      { heading: 'Links to other websites', body: [
        'This site links to Instagram, Artesana and Studio T, among others. When you follow a link, the other website’s privacy policy applies.',
      ] },
      { heading: 'Your rights', body: [
        `You have the right to access the information I hold about you, and to have it corrected or deleted. You can also ask for processing to be restricted, object to the processing and request your data in a portable format. Write to ${mail}.`,
        `If you believe I process personal data in breach of the rules, you can complain to the Norwegian Data Protection Authority, ${dt}.`,
      ] },
    ],
  },

  es: {
    updated: 'Última actualización: 29 de noviembre de 2026',
    lead: 'Aquí explico qué datos personales se tratan cuando visitas anna-i.no y qué derechos tienes.',
    sections: [
      { heading: 'Responsable', body: [
        `La responsable del tratamiento es Anahí Sucarrat Johnsen, Oslo, Noruega. Puedes escribirme a ${mail}.`,
      ] },
      { heading: 'Sin cookies ni seguimiento', body: [
        'Este sitio no utiliza cookies, herramientas de análisis, publicidad ni seguimiento. Las fuentes y las imágenes se cargan desde el propio servidor del sitio, también las imágenes de Instagram.',
      ] },
      { heading: 'El formulario de contacto', body: [
        'Cuando envías un mensaje a través del formulario, se tratan tu nombre, tu correo electrónico y tu mensaje. Estos datos solo se usan para responderte.',
        'El mensaje se envía a través del servicio Formspree (Formspree Inc., EE. UU.) a mi correo en Google (Gmail). La base jurídica es mi interés legítimo en responder consultas, o tu deseo de celebrar un acuerdo conmigo (RGPD art. 6.1, letras f y b).',
        'Como Formspree y Google tienen su sede en EE. UU., los datos pueden transferirse allí. Estas transferencias se basan en el Marco de Privacidad de Datos UE–EE. UU. o en las cláusulas contractuales tipo de la UE.',
        'Conservo el mensaje mientras sea necesario para dar seguimiento a tu consulta, y después lo elimino.',
      ] },
      { heading: 'Alojamiento y seguridad', body: [
        'El sitio está alojado en Render (Render Services Inc., EE. UU.). Como todos los sitios web, el servidor registra información técnica, como la dirección IP y la hora, para poder mostrar el sitio y protegerlo de abusos. Para evitar el spam, el servidor recuerda la dirección IP de quien envía el formulario durante un máximo de una hora.',
      ] },
      { heading: 'Videos de YouTube', body: [
        'Los videos de este sitio están en YouTube (Google). No se carga nada de YouTube hasta que haces clic en un video. Entonces se reproduce en el modo de privacidad mejorada de YouTube (youtube-nocookie.com), y Google recibe información según sus propias condiciones.',
      ] },
      { heading: 'Enlaces a otros sitios', body: [
        'Este sitio enlaza, entre otros, a Instagram, Artesana y Studio T. Al seguir un enlace, se aplica la política de privacidad del otro sitio.',
      ] },
      { heading: 'Tus derechos', body: [
        `Tienes derecho a acceder a los datos que tengo sobre ti y a que se rectifiquen o se eliminen. También puedes solicitar la limitación del tratamiento, oponerte a él y pedir tus datos en un formato portable. Escríbeme a ${mail}.`,
        `Si consideras que trato datos personales en contra de la normativa, puedes presentar una reclamación ante la autoridad noruega de protección de datos, ${dt}.`,
      ] },
    ],
  },
};
