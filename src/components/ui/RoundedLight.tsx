


interface Props {
 color : 'red' | 'green' | 'yellow'
}

export default function RoundedLight({ color } : Props) {

 const colorMap  = {
  red : 'bg-win-red',
  yellow : 'bg-win-yellow',
  green : 'bg-win-green'
 }
  return (
    <div
      className={`size-3 rounded-full ${colorMap[color]} hover:brightness-110 transition-all`}
    ></div>
  );
}
