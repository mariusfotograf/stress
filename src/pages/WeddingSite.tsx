import { useParams } from "react-router-dom";
export function WeddingSite() {
  const { slug } = useParams();
  return <div className="container mx-auto px-4 py-24 text-center"><h1>Public Wedding Site: {slug}</h1></div>;
}
