const campusAdvantages = [
  {
    title: 'Kurikulum Berbasis Industri',
    description:
      'Materi belajar selalu diperbarui agar relevan dengan kebutuhan dunia kerja dan teknologi terbaru.',
  },
  {
    title: 'Dosen Profesional & Praktisi',
    description:
      'Belajar langsung dari dosen berpengalaman serta praktisi aktif di bidang masing-masing.',
  },
  {
    title: 'Program Magang & Karier',
    description:
      'Dukungan pusat karier, peluang magang, dan jaringan mitra perusahaan yang luas.',
  },
]

function Advantages() {
  return (
    <section className="advantages-section reveal-up" style={{ animationDelay: '120ms' }}>
      <h2>Keunggulan Kampus</h2>
      <div className="advantages-grid">
        {campusAdvantages.map((advantage) => (
          <article key={advantage.title} className="advantage-card">
            <h3>{advantage.title}</h3>
            <p>{advantage.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Advantages
