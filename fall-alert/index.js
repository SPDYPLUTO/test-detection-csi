export default {
    async fetch(request) {
        return new Response("Hello World! Code is working.", {
            status: 200,
        });
    },
};