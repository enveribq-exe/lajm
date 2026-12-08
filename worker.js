export default {
  fetch(request) {
    const incoming = new URL(request.url);
    const destination = new URL("https://joq-albania.com");
    destination.pathname = incoming.pathname;
    destination.search = incoming.search;
    return Response.redirect(destination, 302);
  },
};
