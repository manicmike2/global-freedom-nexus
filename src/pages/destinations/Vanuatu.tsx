import DestinationPageTemplate from "@/components/DestinationPageTemplate";
import { getDestination } from "@/lib/destination-content";

const Vanuatu = () => <DestinationPageTemplate data={getDestination("vanuatu")} />;
export default Vanuatu;