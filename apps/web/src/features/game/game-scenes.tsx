import Image from "next/image";

const lift = "ease-strong motion-safe:transition-transform motion-safe:duration-250";
const block = "flex items-center gap-2 rounded-lg px-3 py-2 shadow-md";

/** Thumbnail: a small program next to the robot that runs it. Decorative. */
export function BlokScene() {
  return (
    <div aria-hidden className="flex h-56 items-center justify-center gap-6 overflow-hidden bg-night bg-[radial-gradient(ellipse_at_75%_20%,var(--series-a),transparent_65%)] sm:h-72 sm:gap-12">
      <div className={`w-32 rounded-xl bg-(--series-b) p-2 pl-4 shadow-xl sm:w-40 ${lift} group-hover:-translate-y-1`}>
        <div className="my-2 h-2 w-14 rounded-full bg-card/70" />
        <div className="grid gap-1.5">
          <div className={`${block} bg-(--badge-plum)`}>
            <Image src="/images/home/calculator.webp" alt="" width={32} height={32} className="size-7" />
            <span className="h-2 flex-1 rounded-full bg-card/60" />
          </div>
          <div className={`${block} bg-(--badge-teal)`}>
            <Image src="/images/home/search.webp" alt="" width={32} height={32} className="size-7" />
            <span className="h-2 flex-1 rounded-full bg-card/60" />
          </div>
        </div>
        <div className="mt-2 h-2" />
      </div>
      <Image
        src="/images/game/blok/robot-still.png"
        alt=""
        width={224}
        height={224}
        priority
        className={`size-36 drop-shadow-2xl sm:size-52 ${lift} group-hover:-translate-y-2`}
      />
    </div>
  );
}

const tiles = ["", "lime", "", "", "aqua", "", "", "apricot", "", "", "", "lavender", "", "", "sun"];

/** Thumbnail: a tilted corner of the board with two pawns and the die. Decorative. */
export function BoardScene({ className = "h-56 sm:h-72" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative overflow-hidden bg-(--badge-teal) bg-[radial-gradient(ellipse_at_30%_10%,var(--learn-aqua),transparent_70%)] perspective-distant ${className}`}>
      <div className="absolute top-1/2 left-1/2 grid w-96 -translate-x-1/2 -translate-y-1/3 rotate-x-50 -rotate-z-12 grid-cols-5 gap-1.5 rounded-2xl bg-night p-2.5 shadow-2xl sm:w-md">
        {tiles.map((color, index) => (
          <span key={index} className="aspect-square rounded-lg bg-card" style={color ? { background: `var(--learn-${color})` } : undefined} />
        ))}
      </div>
      <Image src="/images/game/board/fox-still.webp" alt="" width={112} height={112} className={`absolute top-[34%] left-[22%] size-20 drop-shadow-xl sm:size-28 ${lift} group-hover:-translate-y-2`} />
      <Image src="/images/game/board/cat-still.webp" alt="" width={112} height={112} className={`absolute top-[18%] left-[48%] size-20 drop-shadow-xl sm:size-28 ${lift} group-hover:-translate-y-1`} />
      <Image src="/images/game/board/die-still.webp" alt="" width={80} height={80} className="absolute right-[12%] bottom-[12%] size-14 drop-shadow-xl sm:size-20" />
    </div>
  );
}
