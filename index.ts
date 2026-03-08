import { Request, Response } from 'express';
import * as express from 'express';
import * as sharp from 'sharp';
const cors = require('cors');

const app = express();
const port = 3000;
app.use(express.json({ limit: '20mb' }));
app.use(cors());


app.get('/image/:imageName', (req: Request, res: Response) => {
    const imageName =  req.params.imageName 
    const imagePath = __dirname + '/images/' + imageName
    res.sendFile(imagePath);
});

app.get('/image-processed/:imageName', async (req: Request, res: Response) => {
    const imageName = req.params.imageName; 
    const imagePath = __dirname + '/images/' + imageName
    try {
        const processedImage = await TransformImage(imagePath);
        res.set('Content-Type', 'image/webp');
        res.send(processedImage);
    } catch (error) {
        res.status(500).send('Error processing image');
    }
});

async function TransformImage(imagePath: string): Promise<Buffer> {
  await new Promise(resolve => setTimeout(resolve, 3000));  // Simular procesamiento lento (3 segundos)
  return sharp(imagePath)
    .resize({ width: 1000 }) // Redimensionar a 1000px de ancho, mantiene aspecto
    .sharpen() // Añadir enfoque
    .grayscale() // Convertir a escala de grises
    .webp({ quality: 80 }) // Convertir a WebP con 80% calidad
    .flop() // Voltear horizontalmente
    .blur(2) // Aplicar desenfoque
    .toBuffer();
}
app.listen(port, () => {
  console.log(`Processor image app listening at http://localhost:${port}`);
});