export const InfoSection = ({
	title,
	body,
}: {
	title: string;
	body: string;
}) => (
	<section className="flex flex-col gap-2">
		<h2 className="font-serif text-2xl font-semibold italic">{title}</h2>
		<p className="leading-relaxed text-pretty">{body}</p>
	</section>
);
