import React from 'react';
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import {comments} from "../../../../data/index"
import TravelerReviewCard from "./components/TravelerReviewCard";

function TravelerReviews(props) {
    return (
        <section className="container mx-auto px-4 py-12">

            {/*<!-- ! -------------------- Section Heading -------------------- ! -->*/}
            <SectionTitle title="نظرات مسافران" />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                {comments.map((comment) => (
                   <TravelerReviewCard key={comment.id} {...comment} />
                ))}

            </div>

        </section>
    );
}

export default TravelerReviews;