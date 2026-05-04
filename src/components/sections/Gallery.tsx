import React from 'react';

const Gallery: React.FC = () => {
  const galleryItems = [
    { text: "Primeira noite na estrada" },
    { text: "Cidade nova" },
    { text: "Trilha inesperada" },
    { text: "Pôr do sol na rota" },
    { text: "Café de beira de estrada" },
    { text: "Novo marco da jornada" },
  ];

  return (
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Registros da estrada</h2>
      <p>Momentos capturados ao longo da jornada.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
        {galleryItems.map((item, index) => (
          <div key={index} style={{ position: 'relative', height: '200px', borderRadius: '8px', overflow: 'hidden', background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)' }}>
            <img src={`https://via.placeholder.com/300x200?text=Placeholder+${index + 1}`} alt={item.text} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'rgba(0,0,0,0.5)', color: 'white', padding: '0.5rem', textAlign: 'center' }}>
              <p style={{ margin: '0' }}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;