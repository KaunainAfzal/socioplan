import { Spinner } from "@/components/ui/spinner";
import { requireAuthenticated } from "@/services/betterAuth/utils";
import { Suspense } from "react";

const Page = async () => {
  return (
    <Suspense fallback={<Spinner />}>
      <ProtectedContent />
    </Suspense>
  );
};

const ProtectedContent = async () => {
  await requireAuthenticated("/auth");

  return (
    <div>
      <p>Hello</p>
    </div>
  );
};

export default Page;

// import { Spinner } from "@/components/ui/spinner";
// import { isAuthenticated } from "@/services/betterAuth/auth-server";
// import { Suspense } from "react";

// const Page = async () => {
//   return (
//     <Suspense fallback={<Spinner />}>
//       <ProtectedContent />
//     </Suspense>
//   );
// };

// const ProtectedContent = async () => {
//   const hasToken = await isAuthenticated();
//   if (!hasToken) {
//     return <div>Unauthorized</div>;
//   }

//   return (
//     <div>
//       <p>Hello</p>
//     </div>
//   );
// };

// export default Page;
