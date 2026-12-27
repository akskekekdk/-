// 접속자가 보낸 값 다듬기. 문자열·숫자가 아닌 값은 빈 문자열로 본다({"toString":1} 같은 값에 예외가 나지 않게)
export const str = (x) => (typeof x === "string" || typeof x === "number" ? String(x) : "");
export const num = (x) => Number(str(x)) | 0;
export const clean = (s, n) => str(s).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
// 이름: 글자 방향을 뒤집거나 보이지 않는 문자를 빼고, 이모지가 반으로 잘리지 않게 눈에 보이는 글자 단위로 12자까지
const seg = new Intl.Segmenter("ko", { granularity: "grapheme" });
export const cleanName = (s) => {
  const t = clean(s, 200).replace(/[\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff\u115f\u1160\u3164]/g, "").trim(); let out = "";
  if (!/[\p{L}\p{N}\p{P}\p{S}]/u.test(t)) return "익명";
  for (const { segment } of [...seg.segment(t)].slice(0, 12)) if (out.length + segment.length <= 60) out += segment;
  return (out.isWellFormed ? out.toWellFormed() : out) || "익명";
};
// 참가자 id 는 그 사람의 자리를 되찾는 열쇠라서 본인에게만 보낸다. 다른 사람에게는 공개용 값(pub)을 보낸다
export const newPub = () => "~" + crypto.randomUUID().slice(0, 18);
export const cleanId = (x) => { const id = clean(x, 40); return id && !id.startsWith("~") ? id : crypto.randomUUID(); };
export const pub8 = (p) => p.pub.slice(0, 9);
// pub 으로 쓴 메시지(JSON)를 받는 사람 눈높이로 바꾼다: 자기 것만 진짜 id 로 보인다
export const forMe = (p, json) => json.replaceAll(JSON.stringify(p.pub), () => JSON.stringify(p.id)).replaceAll(JSON.stringify(pub8(p)), () => JSON.stringify(p.id.slice(0, 8)));
