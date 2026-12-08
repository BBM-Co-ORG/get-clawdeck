# ClawDeck · จัดทีม AI ให้ทำงานด้วยกัน

ClawDeck รวมแชตกับบอต กลุ่มทำงาน บอร์ด และการตรวจรับไว้ในพื้นที่เดียว ตั้งผู้ช่วยตามบทบาท ให้ Chief ช่วยประสานเมื่องานต้องใช้หลายคน แล้วตรวจร่างและไฟล์ก่อนอนุมัติ

[เปิดเว็บไซต์](https://bbm-co-org.github.io/get-clawdeck/) · [คู่มือภาษาไทยพร้อมภาพ](https://bbm-co-org.github.io/get-clawdeck/#guide) · [สนใจทดลองใช้](https://bbm-co-org.github.io/get-clawdeck/#pilot)

![หน้าแชต ClawDeck พร้อม Chief และทีมผู้เขียนกับผู้ตรวจ](assets/screens/01-bots.webp)

## เริ่มจากต้นแบบ

ในแอป เลือก **สร้างพื้นที่ → เริ่มจากต้นแบบ** แล้วเลือกว่าจะนำเข้า **ทีมและบริบท** หรือ **ทีมพร้อมตัวอย่างงาน** ตั้งโมเดลและเริ่มพื้นที่เมื่อพร้อมสั่งงานจริง

- [ต้นแบบพื้นที่ทำงาน](templates/workspaces/) มีทีมคอนเทนต์ธุรกิจเล็ก ทีมเตรียมข้อเสนอขาย ทีมตอบลูกค้า ทีมสรุปประชุม และทีมสร้างบทเรียน
- [คลังคำสั่งตัวอย่าง](templates/prompts/) ใช้คัดลอกไปส่งให้บอตที่คุณมีอยู่แล้ว
- [เดโมการตรวจรับไฟล์](https://bbm-co-org.github.io/get-clawdeck/#demo) บันทึกจาก UI รุ่นปัจจุบัน ใช้ไฟล์และข้อมูล QA สมมติ

## ดาวน์โหลดและติดตั้ง

- **Public repo นี้** มีเว็บ เดโม และต้นแบบ [ดาวน์โหลด ZIP](https://github.com/BBM-Co-ORG/get-clawdeck/archive/refs/heads/main.zip)
- **แอป ClawDeck** อยู่ใน [repo สำหรับผู้ได้รับสิทธิ์ทดลอง](https://github.com/BBM-Co-ORG/clawdeck) และยังไม่มีตัวติดตั้งสาธารณะ ผู้ที่ได้รับสิทธิ์ดาวน์โหลดจาก **Code → Download ZIP** ใน repo แอปได้ เมื่อแตกชุดทดลองแล้ว ให้เปิด `ClawDeck.command` หรือรัน `python3 server.py` ในโฟลเดอร์แอป แล้วเข้า [หน้าแชตบน Mac เครื่องนั้น](http://127.0.0.1:18800/bots)
- **thClaws** ใช้รันบอตและเครื่องมือ ดาวน์โหลด [thClaws 0.159.0 Universal สำหรับ macOS](https://github.com/thClaws/thClaws/releases/download/v0.159.0/thclaws-v0.159.0-universal-apple-darwin.dmg) และติดตั้งใน `/Applications`

[ดูขั้นตอนติดตั้งและตั้งค่าโมเดล](https://bbm-co-org.github.io/get-clawdeck/#install)

## Runtime และความพร้อมใช้งาน

ClawDeck รุ่นทดลองเริ่มบน Mac และยังไม่ได้ทดสอบบน Windows การรันบอตบนเครื่องใช้ Python 3.10 ขึ้นไป, thClaws 0.159.0 และ Ollama พร้อมโมเดลหรือ OpenCode Go ที่ตั้งค่าแล้ว การเชื่อมต่อ Hermes อยู่ระหว่างทดลองและยังไม่มีตัวเลือกในหน้าแอป

[thClaws](https://thclaws.ai/) คือ runtime โอเพนซอร์สสำหรับรันบอตและเครื่องมือ ClawDeck เพิ่มพื้นที่จัดทีมและตรวจรับงาน ขอบคุณทีม thClaws และผู้ร่วมพัฒนาที่สร้างรากฐานให้เราต่อยอด [ซอร์สและผู้ร่วมพัฒนา](https://github.com/thClaws/thClaws)

ที่เก็บนี้ใช้เผยแพร่เว็บไซต์ เดโม และต้นแบบ หากแจ้งปัญหาผ่าน [GitHub Issues](https://github.com/BBM-Co-ORG/get-clawdeck/issues) ให้ใช้ข้อมูลตัวอย่างเพราะเป็นพื้นที่สาธารณะ

## สัญญาอนุญาต

โค้ด ClawDeck ใช้ [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) ฟอนต์ที่ใช้บนเว็บเผยแพร่พร้อมสัญญาอนุญาตของแต่ละชุดใน [assets/fonts](assets/fonts/)
