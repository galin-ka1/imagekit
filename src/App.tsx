import  { useState } from 'react';
import { IKContext, IKUpload } from 'imagekitio-react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import {setImageUrl, setUploadError, setUploading} from './features/imageSlice.ts';

const publicKey = 'public_azqW/NgGjRlHzL8Vq2vTNMquRtQ=';
const urlEndpoint = 'https://ik.imagekit.io/kiffmmvl9';

export const authenticator = async () => {
    const res = await fetch('http://localhost:3001/auth');
    const data = await res.json();
    return data;
};
const App = () => {
    const dispatch = useAppDispatch();
    const { url, status, error } = useAppSelector((state) => state.image);
    const [showUploader, setShowUploader] = useState(false);

    return (
        <div style={{ textAlign: 'center', padding: '40px' }}>
            <h2>Loading picture through ImageKit</h2>

            {!showUploader ? (
                <button onClick={() => setShowUploader(true)}>Load the picture</button>
            ) : (
                <IKContext
                    publicKey={publicKey}
                    urlEndpoint={urlEndpoint}
                    authenticationEndpoint={authenticationEndpoint}
                >
                    <IKUpload
                        fileName="user-upload.jpg"
                        useUniqueFileName={true}
                        isPrivateFile={false}
                        onUploadStart={() => dispatch(setUploading())}
                        onSuccess={(result) => {
                            console.log('Loaded:', result);
                            dispatch(setImageUrl(result.url));
                        }}
                        onError={(error) => {
                            console.error(' Error:', error);
                            dispatch(setUploadError(error.message));
                        }}
                    />
                </IKContext>
            )}

            <div style={{ marginTop: '30px' }}>
                {status === 'uploading' && <p>Loading...</p>}
                {status === 'error' && <p style={{ color: 'red' }}>Error: {error}</p>}
                {url && (
                    <div>
                        <p>Результат:</p>
                        <img src={url} alt="Loaded" width={500} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;