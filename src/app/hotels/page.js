export async function getData() {
  const res = await fetch("https://snowtooth-hotel-api.fly.dev");
  return res.json();
}

export default async function Page() {
  const hotels = await getData();
  return (
    <main>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <table className="w-1/2 mx-auto border-collapse striped">
          <thead className="text-left">
            <tr>
              <th>Hotel Name</th>
              <th>Capacity</th>
              <th>Pool</th>
              <th>Spa</th>
              <th>SkiIN</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody className="text-left">
            {hotels.map((hotel) => (
              <tr>
                <td>{hotel.name}</td>
                <td>{hotel.capacity}</td>
                <td>{hotel.pool ? "Yes" : "No"}</td>
                <td>{hotel.spa ? "Yes" : "No"}</td>
                <td>{hotel.skiIn ? "Yes" : "No"}</td>
                <td>{hotel.avgCost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
