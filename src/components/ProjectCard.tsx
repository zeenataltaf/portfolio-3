interface Props {
  title: string;
  desc: string;
  image: string;
}

export default function ProjectCard({ title, desc, image }: Props) {
  return (
    <div className="flip w-full h-64">
      <div className="flip-inner w-full h-full">
        <div className="flip-front absolute inset-0 bg-linear-to-br from-purple-600 to-indigo-600 rounded-xl p-6">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="mt-2 text-sm">{desc}</p>
        </div>
        <div className="flip-back absolute inset-0 rounded-xl overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
