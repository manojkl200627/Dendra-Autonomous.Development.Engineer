const reviews=[];

for(const func of project.functions){

    const review=
        await reviewFunction(func,ai);

    reviews.push(review);

}