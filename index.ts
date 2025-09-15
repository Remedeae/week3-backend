// A function that searches for jobs
// A function that runs our app
// the command to start everything
type KeywordType = {
  profession?: string,
  city?: string,
}

const searchJobs = async (keyword: KeywordType) => {
  try {
    const result = `https://jobsearch.api.jobtechdev.se/search?q=${keyword.city} ${keyword.profession}&offset=0&limit=1`;
    const response = await fetch(result);
    const data = await response.json();

    console.log(`\nFound ${data.hits.length} jobs`);
    console.log("-".repeat(50));
    //console.log(data);

    data.hits.forEach((job: any, index: number) => {
      const pubDate: Date = new Date(job.publication_date);
      //console.log("pubDate: ", pubDate);
      console.log(`${index + 1}. ${job.headline}`);
      console.log(`Company: ${job.employer.name}`);
      console.log(`Location: ${job.workplace_address.municipality}`);
      console.log(`Publication: ${pubDate.toISOString().split("T")[0]}`);
      console.log("-".repeat(50));
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    }
  }
};

const runApp = () => {
  try {
    console.log("Welcome to the Job Search App!");
    console.log("This app searches for jobs using JobTeach API");
    const keyword: KeywordType = {
      profession: "Fullstack",
      city: "Göteborg",
    };
    if (keyword.city === undefined) {
      keyword.city = "";
    } else if (keyword.profession === undefined) {
      keyword.profession = "";
    };
    searchJobs(keyword);
  } catch (error : unknown) {
    console.error(error);
  }
};

runApp();
