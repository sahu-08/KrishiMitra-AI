import { useState } from 'react';

const VISION_API_URL =
    import.meta.env.VITE_VISION_API_URL ||
    'https://krishimitra-vision.onrender.com';

export default function Disease() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const onFileChange = (e) => {
        const chosen = e.target.files?.[0] || null;
        setFile(chosen);
        setResult(null);
        setError('');
        setPreview(chosen ? URL.createObjectURL(chosen) : '');
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const res = await fetch(`${VISION_API_URL}/predict`, {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) {
                throw new Error(`Prediction failed (${res.status})`);
            }

            setResult(await res.json());
        } catch (err) {
            setError(err.message || 'Could not reach vision API');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            className="panel"
            style={{ maxWidth: '560px', margin: '1.5rem auto' }}
        >
            <h1>Plant disease detection</h1>
            <p className="muted">
                Upload a clear single-leaf photo to check for PlantVillage
                diseases.
            </p>

            <form className="form" onSubmit={onSubmit}>
                <input type="file" accept="image/*" onChange={onFileChange} />
                {preview && (
                    <img
                        src={preview}
                        alt="Selected leaf preview"
                        style={{
                            maxWidth: '100%',
                            maxHeight: '260px',
                            borderRadius: '10px',
                        }}
                    />
                )}
                <button
                    className="btn primary"
                    type="submit"
                    disabled={!file || loading}
                >
                    {loading ? 'Analyzing...' : 'Predict disease'}
                </button>
            </form>

            {error && <p className="error">{error}</p>}

            {result && (
                <div style={{ marginTop: '1.25rem' }}>
                    <h2>
                        {result.prediction} (
                        {(result.confidence * 100).toFixed(2)}%)
                    </h2>
                    {result.status === 'uncertain' && (
                        <p className="muted">
                            Low confidence — try a closer, well-lit leaf photo.
                        </p>
                    )}
                    <ul>
                        {result.top_3?.map((item) => (
                            <li key={item.label}>
                                {item.label}:{' '}
                                {(item.confidence * 100).toFixed(2)}%
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}
