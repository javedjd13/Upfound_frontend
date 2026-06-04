import React from 'react'
import { useSelector } from "react-redux";
import PostJobForm from '../../components/dashboard/post-job/PostJobForm';

const PostJob = () => {

    const { sidebarOpen } = useSelector((state) => state.handle);

    return (
      <div
        className={`
           
           `}
      >
    <PostJobForm/>
      </div>
    );
}

export default PostJob