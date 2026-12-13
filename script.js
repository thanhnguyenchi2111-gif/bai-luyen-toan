(function(){
  var MODE="files";
  var CHAPTERS=[
    {name:"Chương I · Phương trình và hệ phương trình bậc nhất hai ẩn",items:[
      {id:"bai-2",tag:"Bài 2",title:"Giải hệ hai phương trình bậc nhất hai ẩn"},
      {id:"bai-3",tag:"Bài 3",title:"Giải bài toán bằng cách lập hệ phương trình"},
      {id:"cuoi-chuong-1",tag:"Ôn tập",title:"Bài tập cuối Chương I"}]},
    {name:"Chương II · Phương trình và bất phương trình bậc nhất một ẩn",items:[
      {id:"bai-4",tag:"Bài 4",title:"Phương trình quy về phương trình bậc nhất một ẩn"},
      {id:"bai-5",tag:"Bài 5",title:"Bất đẳng thức và tính chất"},
      {id:"bai-6",tag:"Bài 6",title:"Bất phương trình bậc nhất một ẩn"},
      {id:"cuoi-chuong-2",tag:"Ôn tập",title:"Bài tập cuối Chương II"}]},
    {name:"Chương III · Căn thức",items:[
      {id:"bai-8",tag:"Bài 8",title:"Khai căn bậc hai với phép nhân và phép chia"},
      {id:"bai-9",tag:"Bài 9",title:"Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai"},
      {id:"bai-10",tag:"Bài 10",title:"Căn bậc ba và căn thức bậc ba"},
      {id:"tong-hop",tag:"Chuyên đề",title:"Tổng hợp rút gọn căn thức bậc hai"}]}
  ];
  var FILES={"bai-2": "pages/bai-2.html", "bai-3": "pages/bai-3.html", "cuoi-chuong-1": "pages/cuoi-chuong-1.html", "bai-4": "pages/bai-4.html", "bai-5": "pages/bai-5.html", "bai-6": "pages/bai-6.html", "cuoi-chuong-2": "pages/cuoi-chuong-2.html", "bai-8": "pages/bai-8.html", "bai-9": "pages/bai-9.html", "bai-10": "pages/bai-10.html", "tong-hop": "pages/tong-hop.html"};
  var DATA={};
  var flat=[];CHAPTERS.forEach(function(c){c.items.forEach(function(i){flat.push(i)})});
  var nav=document.getElementById("nav"),frame=document.getElementById("frame"),home=document.getElementById("home"),
      prev=document.getElementById("prev"),next=document.getElementById("next"),titleEl=document.getElementById("title");
  var navHtml='<a href="#" class="home" data-id="">🏠 Trang chủ</a>',homeHtml='<h2>Ôn tập Toán 9</h2><p class="lead">Sách Kết nối tri thức với cuộc sống · Cô Mai Dạy Toán – THCS Văn Khê. Chọn một bài để bắt đầu.</p>';
  CHAPTERS.forEach(function(c){
    navHtml+='<h2>'+c.name.split(" · ")[0]+'</h2>';
    homeHtml+='<div class="chap"><h3>'+c.name+'</h3><div class="cards">';
    c.items.forEach(function(i){
      navHtml+='<a href="#'+i.id+'" data-id="'+i.id+'">'+i.tag+': '+i.title+'</a>';
      homeHtml+='<a class="card" href="#'+i.id+'"><b>'+i.tag+'</b><span>'+i.title+'</span></a>';
    });
    homeHtml+='</div></div>';
  });
  nav.innerHTML=navHtml;document.getElementById("homeInner").innerHTML=homeHtml;
  function show(){
    var id=location.hash.replace("#","");var idx=flat.findIndex(function(i){return i.id===id});
    document.body.classList.remove("open");
    nav.querySelectorAll("a").forEach(function(a){a.classList.toggle("on",a.dataset.id===(idx<0?"":id))});
    if(idx<0){home.classList.remove("hidden");frame.classList.add("hidden");frame.removeAttribute("src");frame.removeAttribute("srcdoc");
      titleEl.innerHTML='Toán 9 – Cô Mai Dạy Toán<small>Kết nối tri thức với cuộc sống · THCS Văn Khê</small>';
      prev.disabled=true;next.disabled=flat.length===0;next.dataset.to=flat[0].id;prev.dataset.to="";return}
    var it=flat[idx];home.classList.add("hidden");frame.classList.remove("hidden");
    titleEl.innerHTML=it.tag+'<small>'+it.title+'</small>';
    if(MODE==="inline"){frame.srcdoc=DATA[id]}else{frame.src=FILES[id]}
    prev.disabled=idx===0;next.disabled=idx===flat.length-1;
    prev.dataset.to=idx>0?flat[idx-1].id:"";next.dataset.to=idx<flat.length-1?flat[idx+1].id:"";
    document.title=it.tag+' – Toán 9 – Cô Mai Dạy Toán';
  }
  prev.onclick=function(){if(prev.dataset.to)location.hash=prev.dataset.to};
  next.onclick=function(){if(next.dataset.to)location.hash=next.dataset.to};
  nav.querySelector(".home").onclick=function(e){e.preventDefault();history.pushState(null,"",location.pathname+location.search);show()};
  document.getElementById("menu").onclick=function(){document.body.classList.toggle("open")};
  document.getElementById("scrim").onclick=function(){document.body.classList.remove("open")};
  window.addEventListener("hashchange",show);show();
})();
