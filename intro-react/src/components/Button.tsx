interface Props {
    text: string;
    backgroundColor?: string;
    width?: string;
}

export default function Button(props: Props) {
  return (
    <button style={{ backgroundColor: props.backgroundColor, width: props.width }} className="bg-cyan-300 text-black hover:bg-cyan-600 font-medium py-2 px-6 rounded-sm">{props.text}</button>
  )
}
