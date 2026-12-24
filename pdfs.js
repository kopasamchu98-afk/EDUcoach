// শুধু এই তালিকার পিডিএফ অ্যাপে দেখাবে
const PDFS=[["international.pdf","আন্তর্জাতিক বিষয়াবলী (পর্ব ১)","International Affairs (Part 1)"]];
const PDF_CATS=["bcs","nurse","psc","jobs","primary"];
function pdfList(){
 frame(T("আন্তর্জাতিক ও বাংলাদেশ","International & Bangladesh"),pdfs);
 PDFS.forEach(([f,bn,en])=>{const a=el("a","📄 "+T(bn,en),"card");a.href=f;a.target="_blank";a.style.display="block"});
}
