// শুধু এই তালিকার পিডিএফ অ্যাপে দেখাবে: [ফাইল, বাংলা নাম, ইংরেজি নাম, কোন কোন অপশনে]
const PDFS=[
 ["international.pdf","আন্তর্জাতিক বিষয়াবলী (পর্ব ১)","International Affairs (Part 1)",["bcs","nurse","psc","jobs","primary","intl"]],
 ["midwife.pdf","মিডওয়াইফ নিয়োগ প্রশ্নব্যাংক","Midwife Recruitment Question Bank",["nurse","midwife"]]
];
const PDF_CATS=["bcs","nurse","psc","jobs","primary"];
function pdfList(key){
 const title=key==="intl"?T("আন্তর্জাতিক ও বাংলাদেশ","International & Bangladesh"):key==="midwife"?T("নার্সিং ও মিডওয়াইফারি","Nursing & Midwifery"):T("পিডিএফ","PDF");
 frame(title,pdfs);
 PDFS.filter(p=>p[3].includes(key)).forEach(([f,bn,en])=>{const a=el("a","📄 "+T(bn,en),"card");a.href=f;a.target="_blank";a.style.display="block"});
}
