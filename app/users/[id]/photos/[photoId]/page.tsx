import React from 'react'
interface PhotoPagesProps {
    params:{id:number, photoId:number}
}

    

const PhotoPages = ({params:{id, photoId}}:PhotoPagesProps) => {
  return (
    <div>
      PhotoPages {id} {photoId}
    </div>
  )
}

export default PhotoPages
