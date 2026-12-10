"use strict";
(() => {
  const states = {
    draft: {role:"ผู้ร่าง · ฉบับแรก",state:"พร้อมให้ Reviewer ตรวจ",title:"กาแฟแก้วแรกของวัน<br>ที่ร้านเช้าวันดี",body:"อเมริกาโนเย็น 65 บาท เปิดจันทร์–ศุกร์ 07:00–16:00 วันนี้มีบริการส่งฟรีถึงออฟฟิศ แวะมาเติมความสดชื่นก่อนเริ่มงานกัน",noteTitle:"บรีฟที่ทั้งทีมใช้ร่วมกัน",note:"ราคา 65 บาท · รับที่หน้าร้านเท่านั้น · ไม่มีโปรโมชันหรือบริการจัดส่ง"},
    review: {role:"Reviewer · ผลตรวจร่างแรก",state:"ขอแก้ก่อนส่งมอบ",title:"ข้อมูลจัดส่ง<br>ยังไม่ตรงกับบรีฟ",body:"ร่างแรกเพิ่มคำว่า “ส่งฟรีถึงออฟฟิศ” ทั้งที่บรีฟระบุว่ารับที่หน้าร้านเท่านั้น กรุณาตัดข้อความจัดส่งออก และคงราคา เวลาเปิดร้าน กับคำชวนแวะมาหน้าร้านไว้",noteTitle:"ส่งกลับให้ผู้ร่าง",note:"ผู้ร่างได้รับทั้งร่างฉบับแรกและข้อแก้นี้ พร้อมบรีฟกับเกณฑ์เดิม"},
    revision: {role:"ผู้ร่าง · ฉบับแก้ที่ตรวจซ้ำแล้ว",state:"ผ่านเกณฑ์ตัวอย่าง · รอคนตรวจรับ",title:"เช้าวันดี เริ่มที่กาแฟ<br>แก้วโปรดของคุณ",body:"อเมริกาโนเย็น 65 บาท ที่ร้านเช้าวันดี เปิดจันทร์–ศุกร์ 07:00–16:00 รับที่หน้าร้านเท่านั้น แวะมาเติมความสดชื่นก่อนเริ่มงานกัน",noteTitle:"ผู้ตรวจช่วยจับอะไร",note:"ตัดคำว่า “ส่งฟรีถึงออฟฟิศ” ที่ร่างแรกเพิ่มเกินบรีฟ ผู้ตรวจอ่านฉบับแก้แล้ว คุณยังเป็นคนตรวจรับก่อนใช้จริง"}
  };
  const controls = [...document.querySelectorAll("[data-stage]")];
  const sheet = document.querySelector("#demo-sheet");
  if (!sheet) return;
  controls.forEach(button => button.addEventListener("click", () => {
    const data = states[button.dataset.stage];
    if (!data) return;
    controls.forEach(item => item.setAttribute("aria-pressed",String(item === button)));
    document.querySelector("#sample-role").textContent=data.role;
    document.querySelector("#sample-state").textContent=data.state;
    document.querySelector("#sample-title").innerHTML=data.title;
    document.querySelector("#sample-body").textContent=data.body;
    document.querySelector("#sample-note-title").textContent=data.noteTitle;
    document.querySelector("#sample-note").textContent=data.note;
    sheet.classList.remove("is-changing");
    requestAnimationFrame(() => sheet.classList.add("is-changing"));
  }));
})();
