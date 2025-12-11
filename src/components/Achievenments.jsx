export default function Achievements() {
  const achievements = [
    "Solved 190+ problems on LeetCode, focusing on arrays, graphs and DP.",
    "Completed Supreme DSA Course (CodeHelp) and React.js Course (Namaste Dev).",
    "Built multiple real-world projects including a Food Delivery App and Flight Route Optimization tool.",
    "Participated in Hindi & English debate competitions, improving communication and reasoning.",
  ];

  return (
    <section id="achievements" className="section fade-up-delay">
      <h2 className="section-title">Achievements</h2>
      <div className="cards-list">
        {achievements.map((item) => (
          <article key={item} className="card">
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
