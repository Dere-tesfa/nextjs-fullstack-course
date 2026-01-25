
interface Props {
    params:{id:number}
}

const UserDetailPage = ({params:{id}}:Props) => {
  return (
    <div>
       UserDetalePage {id} 
    </div>
  ) 
} 

export default UserDetailPage;
