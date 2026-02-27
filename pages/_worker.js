addEventListener(
"fetch",event => {
let url=new URL(event.request.url);
url.hostname="https://gtred.pages.dev";
let request=new Request(url,event.request);
event. respondWith(
fetch(request)
)
}
)