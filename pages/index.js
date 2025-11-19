export async function getStaticProps() {
  const students = [
    { id: 1, name: "Abigail Milka Kornelius", age: 17 },
    { id: 2, name: "Albert", age: 16 },
    { id: 3, name: "Irene Djaya", age: 15 },
  ];

  return {
    props: {
      students,
      lastUpdatedAt: new Date().toLocaleString(),
    },
    revalidate: 30,
  };
}

export default function StudentsISR({ students, lastUpdatedAt }) {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Students</h1>
      <p><strong>Last Updated At:</strong> {lastUpdatedAt}</p>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} ({student.age} years old)
          </li>
        ))}
      </ul>
      <small style={{ color: "gray" }}>
        This page automatically regenerates every 30 seconds.
      </small>
    </div>
  );
}