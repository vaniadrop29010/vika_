document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".main-nav");
  if(toggle&&nav){
    toggle.addEventListener("click",()=>{
      const opened=nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(opened));
      toggle.setAttribute("aria-label",opened?"Закрыть меню":"Открыть меню");
    });
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
      toggle.setAttribute("aria-label","Открыть меню");
    }));
    document.addEventListener("click",event=>{
      if(!nav.contains(event.target)&&!toggle.contains(event.target)){
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded","false");
        toggle.setAttribute("aria-label","Открыть меню");
      }
    });
  }

  const revealItems=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12});
    revealItems.forEach(item=>observer.observe(item));
  }else revealItems.forEach(item=>item.classList.add("visible"));

  const galleryItems=document.querySelectorAll(".gallery-item");
  if(galleryItems.length){
    let lightbox=document.querySelector(".lightbox");
    if(!lightbox){
      lightbox=document.createElement("div");
      lightbox.className="lightbox";
      lightbox.setAttribute("aria-hidden","true");
      document.body.appendChild(lightbox);
    }
    let image=lightbox.querySelector("img");
    if(!image){
      image=document.createElement("img");
      image.alt="";
      lightbox.insertBefore(image,lightbox.querySelector(".lightbox-caption"));
    }
    let caption=lightbox.querySelector(".lightbox-caption");
    if(!caption){
      caption=document.createElement("div");
      caption.className="lightbox-caption";
      lightbox.appendChild(caption);
    }
    let close=lightbox.querySelector(".lightbox-close");
    if(!close){
      close=document.createElement("button");
      close.className="lightbox-close";
      close.type="button";
      close.setAttribute("aria-label","Закрыть просмотр");
      close.textContent="×";
      lightbox.appendChild(close);
    }
    const hide=()=>{
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden","true");
      image.removeAttribute("src");
      document.body.style.overflow="";
    };
    galleryItems.forEach(item=>item.addEventListener("click",()=>{
      const match=item.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
      if(!match)return;
      image.src=match[1];
      image.alt=item.dataset.caption||"Фотография Йошкар-Олы";
      caption.textContent=item.dataset.caption||"Йошкар-Ола";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden","false");
      document.body.style.overflow="hidden";
      close.focus();
    }));
    close.addEventListener("click",hide);
    lightbox.addEventListener("click",event=>{if(event.target===lightbox)hide();});
    document.addEventListener("keydown",event=>{if(event.key==="Escape"&&lightbox.classList.contains("open"))hide();});
  }
});