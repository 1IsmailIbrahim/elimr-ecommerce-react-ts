import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import "@/custom-scroll.css";

interface DashboardCardProps {
  title: string;
  description: string;
  content: React.ReactNode;
  maxRows?: number;
}

const AnalyticsCard = ({
  title,
  description,
  content,
  maxRows = 8,
}: DashboardCardProps) => {
  return (
    <Card className="transition-transform transform duration-300">
      <CardHeader className="pb-2 gap-2">
        <div>
          <CardDescription className="text-sm">{description}</CardDescription>
          <CardTitle className="text-5xl font-bold">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent
        className={`grid gap-2 overflow-y-auto custom-scroll`}
        style={{ maxHeight: `${maxRows * 48}px` }}
      >
        {content}
      </CardContent>
    </Card>
  );
};

export default AnalyticsCard;
