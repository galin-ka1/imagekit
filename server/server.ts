import express from 'express';
import cors from 'cors';
import { imagekit } from './utils/imagekit';

const app = express();
app.use(cors());

app.get('/auth', (req, res) => {
    const authParams = imagekit.getAuthenticationParameters();
    res.json(authParams);
});
