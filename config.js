// ตั้งค่าที่นี่ที่เดียว
const API_URL='https://script.google.com/macros/s/AKfycbxjAZ0zseQQoGNyZGGlpDSoTovnvhwejDXrRXqm1CYFqu3UcNJVE-I2QXvviJW0uagoIQ/exec'; // ลิงก์ /exec ของ Apps Script
const WORK_URL=''; // ว่าง = ใช้ index.html ในโฟลเดอร์เดียวกัน (ใช้ทำ QR)
async function api(fn,args){
  const r=await fetch(API_URL,{method:'POST',body:JSON.stringify({fn:fn,args:args})});
  const j=await r.json();
  if(!j.ok)throw new Error(j.error);
  return j.data;
}
