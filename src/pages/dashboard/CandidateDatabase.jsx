import React from 'react'
import { useSelector } from 'react-redux';

const CandidateDatabase = () => {

    const { sidebarOpen } = useSelector((state) => state.handle);


    return (
      <div
        className={` border-2 border-red-400 
                 
             ${sidebarOpen ? "w-[96%]  " : "w-[86%] "}
           
           `}
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
        necessitatibus molestias, quae quis laboriosam cumque debitis voluptatem
        deserunt nisi quas dolores quia repellendus veniam ea? Suscipit
        doloremque numquam, quam tempora aut voluptatum illum repudiandae
        similique consectetur tempore dolores deleniti quo ut corporis amet,
        harum pariatur nostrum! Fuga porro pariatur dignissimos id accusantium
        est aliquam reprehenderit cupiditate dolores ullam cumque odit ex
        mollitia sit, a deserunt necessitatibus? Sunt, culpa. Tempora aspernatur
        dicta possimus iure quia nihil commodi laboriosam, tempore deleniti
        quasi nostrum, facere dolorem sapiente saepe! Numquam explicabo dolor
        doloremque blanditiis beatae fugiat reiciendis soluta praesentium nam
        ratione, earum odit dolorum quo autem possimus aliquid ex cumque odio
        obcaecati sapiente facilis deserunt facere! Officiis mollitia quidem
        sapiente qui, temporibus error facilis! Optio odio esse hic et quas
        ipsum consequuntur nostrum fugiat architecto ratione vitae recusandae,
        soluta id, magnam beatae neque cum similique reprehenderit. Placeat
        nostrum obcaecati ipsa minus, quia distinctio commodi incidunt, fuga
        harum doloribus enim! Animi omnis voluptates provident blanditiis iure
        aliquam. Sit error, optio provident asperiores quaerat atque deserunt
        eaque doloremque? Natus rem nulla minima illo, eaque veniam incidunt sit
        saepe repudiandae quas, voluptas doloremque asperiores, aperiam
        accusantium maxime qui unde excepturi facere deserunt molestias. Sit
        quisquam rerum voluptatibus nesciunt tenetur culpa provident, possimus
        neque explicabo ut non facilis voluptate soluta eligendi enim quo
        reprehenderit, veritatis earum ab molestiae? Adipisci iure hic
        aspernatur quibusdam ullam quasi eligendi corporis molestiae, error sed
        reprehenderit dolores alias quae harum accusamus asperiores sapiente
        commodi. Impedit, deserunt. Totam at mollitia laudantium obcaecati
        similique. Exercitationem voluptatem neque nulla hic debitis, odio quod?
        Accusantium corrupti animi nemo molestias beatae nisi. Quam facilis
        vitae tenetur voluptate totam. Odit exercitationem sint voluptates,
        soluta aliquam accusamus eveniet sequi! Assumenda molestiae nam eligendi
        dolores, tempore corporis aut esse iste blanditiis modi animi. Possimus
        animi quos earum, optio sequi tempora laboriosam!
        {/* here we call form comp */}
      </div>
    );
}

export default CandidateDatabase