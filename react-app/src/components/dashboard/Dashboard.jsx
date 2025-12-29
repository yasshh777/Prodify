
import ProfileCard from "./profileCard";
import ProgressCard from "./ProgressCard";
import PageContainer from "./PageContainer";
import ReviewPage from "./ReviewPage";

export default function DashboardMain() {



  return (
   <div>
      {/* Top section */}
      <div className="flex gap-10 justify-around mt-5 px-4 flex-wrap">

        <ProfileCard className="flex-1"
         title={"Welcome back, Yash"} 
         quote={"Have a good day!"} />

        <ProgressCard className="flex-1"
         title={"In the last 7 days"} />

      </div>

       <PageContainer/>
       <ReviewPage/>

</div>
  );
}
