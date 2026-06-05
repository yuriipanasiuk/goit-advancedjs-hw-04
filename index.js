import{a as w,i as n,S as v}from"./assets/vendor-YwtLADBh.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const u of s.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&t(u)}).observe(document,{childList:!0,subtree:!0});function i(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(e){if(e.ep)return;e.ep=!0;const s=i(e);fetch(e.href,s)}})();const S="29525266-43f22ff86b92049909965975c",B="https://pixabay.com/api/",f=async(o,r=1)=>{const{data:i}=await w.get(B,{params:{key:S,q:o,image_type:"photo",orientation:"horizontal",safesearch:"true",page:r,per_page:15}});return i};n.settings({messageSize:"20",position:"topRight",progressBar:!1,messageColor:"white",messageLineHeight:"24",close:!1,maxWidth:400});const a={form:document.querySelector(".form"),loader:document.querySelector(".loader"),gallery:document.querySelector(".gallery"),loadMoreButton:document.querySelector(".loadMoreButton")},M=new v(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250}),g=o=>{const r=o.reduce((i,t)=>i+`<li class="gallery-item">
      <a href="${t.largeImageURL}">
      <img class ="gallery-image"  src="${t.webformatURL}" alt="${t.tags}" loading="lazy"/></a>
    <div class="info">
      <p class="info-item">
        <b>Likes: </b>${t.likes}
      </p>
      <p class="info-item">
        <b>Views: </b>${t.views}
      </p>
      <p class="info-item">
        <b>Comments: </b>${t.comments}
      </p>
      <p class="info-item">
        <b>Downloads: </b>${t.downloads}
      </p>
    </div>
  </li>`,"");a.gallery.insertAdjacentHTML("beforeend",r),M.refresh()},m=()=>{a.gallery.innerHTML=""},y=()=>{a.loader.classList.add("isActive")},h=()=>{a.loader.classList.remove("isActive")},p=()=>{a.loadMoreButton.classList.add("isActive")},d=()=>{a.loadMoreButton.classList.remove("isActive")};let l=1,c=null,L=null;const b=15,P=async o=>{if(o.preventDefault(),c=o.target.elements["search-text"].value.trim(),!c){n.error({message:"Please enter a search query!"});return}l=1,m(),d(),y();try{const{hits:r,totalHits:i,total:t}=await f(c,l);if(t===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!"}),m();return}g(r),L=document.querySelector("li").getBoundingClientRect().height,o.target.reset(),i>l*b&&p()}catch{n.error({message:"Something went wrong!"}),d()}finally{h()}},q=()=>{window.scrollBy({top:L*2,behavior:"smooth"})},A=async()=>{l+=1,d(),y();try{const{hits:o,totalHits:r}=await f(c,l);g(o),l*b>=r?(n.info({message:"We're sorry, but you've reached the end of search results."}),d()):p(),q()}catch{n.error({message:"Something went wrong!"})}finally{h()}};a.form.addEventListener("submit",P);a.loadMoreButton.addEventListener("click",A);
//# sourceMappingURL=index.js.map
