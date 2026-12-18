import {LoadingPlayer} from "./components/loading";

export default function Loading() {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background">
      <div>
        <LoadingPlayer/>
      </div>
    </div>
  );
}