import Skeleton from "./Skeleton";

const TopSellersSkeleton = () => {
return(
  <>
  {new Array(12).fill(0).map((_, index) => (
  <li className="col-md-12" key={index}>
    <div className="author_list">
      <div className="author_list_pp">
      <Skeleton width="50px" height="50px" borderRadius="50%" />
      </div>
      <div className="author_list_info">
      <Skeleton width="100px" height="20px" />
      <Skeleton width="60px" height="20px" />
      </div>
    </div>
  </li>
))}
  </>
);
}

export default TopSellersSkeleton;