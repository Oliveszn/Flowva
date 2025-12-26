type RewardStatus = "Locked" | "Unlocked" | "Coming Soon";

type RewardCardProps = {
  icon: string;
  title: string;
  description: string;
  points: number;
  status: RewardStatus;
};

const RewardCard = ({
  icon,
  title,
  description,
  points,
  status,
}: RewardCardProps) => {
  const statusColor =
    status === "Unlocked"
      ? "text-green-600"
      : status === "Locked"
      ? "text-red-500"
      : "text-yellow-500";

  return (
    <div className="border rounded-lg p-4 flex flex-col gap-2 bg-white shadow-sm">
      <div className="text-2xl">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="font-medium">{points} pts</span>
        <span className={`${statusColor} font-medium`}>{status}</span>
      </div>
    </div>
  );
};

export default RewardCard;
