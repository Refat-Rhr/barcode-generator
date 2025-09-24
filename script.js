// HTML এলিমেন্টগুলোকে সিলেক্ট করা
const textInput = document.getElementById('barcode-text');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const canvas = document.getElementById('barcode-canvas');
const errorMsg = document.getElementById('error-msg');

// "জেনারেট করুন" বাটনে ক্লিক করলে কী হবে
// আমরা এখানে async ফাংশন ব্যবহার করছি
generateBtn.addEventListener('click', async () => {
    const textToEncode = textInput.value;
    errorMsg.textContent = ''; // আগের এরর মেসেজ মুছে ফেলা
    downloadBtn.style.display = 'none'; // ডাউনলোড বাটন লুকিয়ে ফেলা

    // ক্যানভাস পরিষ্কার করা
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (textToEncode.trim() === '') {
        errorMsg.textContent = 'বারকোড তৈরির জন্য কিছু টেক্সট লিখুন।';
        return;
    }

    try {
        // bwip-js লাইব্রেরিকে কল করা হচ্ছে, কিন্তু এবার callback ছাড়া।
        // await ব্যবহার করার ফলে লাইব্রেরিটি কাজ শেষ না করা পর্যন্ত কোড এখানে অপেক্ষা করবে।
        await bwipjs.toCanvas(canvas, {
            bcid: 'pdf417',       // বারকোডের ধরন
            text: textToEncode,   // ইনপুট টেক্সট
            scale: 3,             // বারকোডের আকার
            height: 15,           // বারকোডের উচ্চতা
            includetext: true,    // টেক্সট নিচে দেখানো হবে কিনা
            textxalign: 'center', // টেক্সটের অবস্থান
        });

        // যদি উপরের লাইনে কোনো error না হয়, তার মানে বারকোড সফলভাবে তৈরি হয়েছে।
        // এখন আমরা ডাউনলোড বাটনটি দেখাব।
        console.log('বারকোড সফলভাবে তৈরি হয়েছে!');
        downloadBtn.style.display = 'inline-block';

    } catch (e) {
        // যদি bwipjs কোনো error থ্রো করে, তাহলে সেটি এখানে ধরা পড়বে।
        console.error(e);
        errorMsg.textContent = 'বারকোড তৈরি করা সম্ভব হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।';
    }
});

// "ডাউনলোড করুন" বাটনে ক্লিক করলে কী হবে
downloadBtn.addEventListener('click', () => {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    // ফাইলের নাম এখানে পরিবর্তন করা হয়েছে
    link.download = 'download.png'; 
    link.click();
});