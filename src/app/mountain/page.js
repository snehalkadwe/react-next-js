async function getData() {
  const res = await fetch("https://snowtooth-api-rest.fly.dev");
  return res.json();
}

export default async function Page() {
  const data = await getData();
  return (
    <main>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          My Mountain Page
          <table className="w-full">
            <thead className="text-left">
              <tr>
                <th>Lift Name</th>
                <th>Current Status</th>
              </tr>
            </thead>
            <tbody className="text-left">
              {data.map((lift) => (
                <tr key={lift.id}>
                  <td>{lift.name}</td>
                  <td>{lift.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </main>
  );
}
