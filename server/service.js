const QRCode=require('qrcode');

exports.formatData=(data)=>{
const qrCodeText=`Product id :${data.id}, Price: ${data.price}`
return qrCodeText;
}

exports.genetateQRCode=async (qrCodeText) => {
   const options={
    errorCorrectionLevel:'M',
    type:'image/png',
    margin:1
   } 
   const qrCodeBuffer=await QRCode.toBuffer(qrCodeText,options);
   return qrCodeBuffer;
}