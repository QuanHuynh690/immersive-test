export function StatusBadge({ isComplete }: { isComplete: boolean }) {
  return (
    <p
      data-testid="card-status"
      className={`uppercase md:text-[11px] xs:text-[9px] font-bold px-1 rounded w-fit 
        ${
          isComplete ? "text-green-700 bg-green-100" : "text-red-600 bg-red-200"
        }`}
    >
      {isComplete ? "Completed" : "Not completed"}
    </p>
  );
}

export default StatusBadge;
