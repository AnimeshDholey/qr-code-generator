const service=require('./service');

exports.generateQR=async (req,res) => {
    try {
        const data=req.body.data;
       const qrCodeText=service.formatData(data);
       const qrCodeBuffer= await service.genetateQRCode(qrCodeText);

//       console.log("BODY:", req.body);
// console.log("DATA:", req.body.data);
// console.log("QR TEXT:", qrCodeText);
console.log("BUFFER LENGTH:", qrCodeBuffer?.length);
      
        	res.setHeader('Content-Disposition', 'attachment; filename=qrcode.png');
		res.type('image/png').send(qrCodeBuffer);
    } catch (error) {
        console.error('Error generating QR code:', error);
		res.status(500).send({ error: 'Internal Server Error' });
    }
}