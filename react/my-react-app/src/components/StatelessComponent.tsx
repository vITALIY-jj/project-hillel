
interface StatelessComponentProps {
  title: string;
  description: string;
}

function StatelessComponent({
  title,
  description,
}: StatelessComponentProps) {
  return (
    <div className="task-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default StatelessComponent;