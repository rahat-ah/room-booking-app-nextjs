
import roomData from '@/data/rooms.json';
import Room from '@/components/room'

export default function Home() {
  return (
    <main className="w-screen flex items-center justify-center mt-38 sm:mt-34">
      <div className="w-[85%] grid grid-cols-1 lg:grid-cols-2 gap-4">
        {
          roomData.length > 0 &&
          roomData.map((room, index) => (
            <Room room={room} key={room.$id} />
          ))
        }
         
      </div>
    </main>
  );
}
