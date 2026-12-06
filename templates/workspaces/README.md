# Workspace templates · ต้นแบบพื้นที่ทำงาน

นำเข้าบอตพร้อมบทบาทและบริบท หรือรวม Project, Rooms และ Board ตัวอย่างในพื้นที่ใหม่ ข้อมูลที่สร้างเป็นของพื้นที่ใหม่ ไม่แก้พื้นที่เดิมและไม่เริ่ม Agent อัตโนมัติ

- [ตรวจและอนุมัติไฟล์ส่งลูกค้า](versioned-approval/) — ผล QA ตรวจ v1 แม้มี v2 ใน Library แล้ว ลองอนุมัติและเปิดไฟล์ที่ปล่อยจาก Board
- [ผู้ช่วยทำคอนเทนต์](content-assistant/) — ลองส่งบรีฟให้บอตหนึ่งตัว แล้วปรับคำตอบโดยใช้บทบาทและบริบทที่ตั้งไว้
- [ทีมร่างและตรวจงาน](draft-review-team/) — เลือกผู้ร่างและผู้ตรวจคนละตัวใน Rooms แล้วนำข้อสรุปไปสร้างการ์ด

## สำหรับผู้เพิ่มต้นแบบ

1. เพิ่ม `<id>/template.json` พร้อม README อธิบายทีม บริบท และวิธีลอง
2. ใช้ schema version 1 ตามตัวอย่าง: id/title/description/context, agents, rooms, prompts; mode เป็น live และ runtime เป็น thclaws สำหรับบอตที่เรียกได้
3. อ้าง agent id ที่มีจริงใน rooms.agents และ prompts.target ห้ามใส่ credential, คำสั่งติดตั้ง หรือโค้ดให้รันอัตโนมัติ
4. `fixture` สงวนให้ตัวสาธิตที่แอปรองรับ ไม่ใช่กลไกนำเข้าไฟล์หรือรันสคริปต์อิสระ
5. รัน `python3 templates/workspaces/build_catalog.py` จากราก repo แล้ว commit catalog ที่สร้างพร้อมไฟล์ต้นแบบ

`index.json` คือรายการที่ ClawDeck รุ่นปรับปรุงอ่าน ส่วน `../../workspace-catalog.json` คงไว้สำหรับรุ่นก่อนหน้าและถูกสร้างให้ตรงกัน ต้องใช้แอปที่รองรับ schema นี้ การเพิ่ม field ใหม่ไม่ได้เพิ่มความสามารถ importer โดยอัตโนมัติ

เริ่มสำรวจจาก [root index](../index.json) ซึ่งชี้มายัง [workspace index](index.json) แต่ละรายการมี `file` และ `readme` ที่อ้างอิงจากโฟลเดอร์ของ index นี้ พร้อมข้อมูลที่แอปใช้ preview/import ในรายการเดียวกัน
