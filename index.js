const pages = [
    {
        id:"p01",
        title:"home",
        description:"Home do app",
        url:"./pages/home/home.html"
    }
]

function openPage(url){
    const frame = document.getElementById("project-frame");

    if(!frame) return;
    frame.src = url || "";

    frame.scrollIntoView({behavior:"smooth", block:"start"});
}

    document.getElementById("home").addEventListener("click", () =>{
        openPage(pages[0].url);
    })
