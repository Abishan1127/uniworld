import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { pageBannerData, blogData } from "../constants/Data";
import Banner from "../components/Banner";
import ScrollingInfo from "../components/ScrollingInfo";
import NewsBlogCard from "../components/NewsBlogCard";
import { Pagination } from "react-bootstrap";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const totalPages = Math.ceil(blogData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBlogs = blogData.slice(startIndex, endIndex);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPaginationItems = () => {
    const items = [];

    items.push(
      <Pagination.Prev
        key="prev"
        onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      />,
    );

    // Page numbers
    for (let page = 1; page <= totalPages; page++) {
      if (
        page === 1 ||
        page === totalPages ||
        (page >= currentPage - 1 && page <= currentPage + 1)
      ) {
        items.push(
          <Pagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </Pagination.Item>,
        );
      } else if (page === currentPage - 2 || page === currentPage + 2) {
        items.push(<Pagination.Ellipsis key={`ellipsis-${page}`} />);
      }
    }

    // Next button
    items.push(
      <Pagination.Next
        key="next"
        onClick={() =>
          currentPage < totalPages && handlePageChange(currentPage + 1)
        }
        disabled={currentPage === totalPages}
      />,
    );

    return items;
  };

  return (
    <>
      <Helmet>
        {/* Basic SEO */}
        <title>Blogs | Uniworld Dental Care | Dental Health & Tips</title>

        <meta
          name="description"
          content="Uniworld Dental Care blog: dental tips, oral health advice, and the latest in cosmetic and restorative dentistry."
        />

        <meta
          name="keywords"
          content="uniworld dental care blog, dental tips, oral health, cosmetic dentistry, restorative dentistry, dental hygiene, dental implants, teeth whitening"
        />

        <meta name="author" content="Uniworld Dental Care" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://uniworlddentalcare.com.au/" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Uniworld Dental Care | Dental Health & Tips"
        />
        <meta
          property="og:description"
          content="Uniworld Dental Care blog: dental tips, oral health advice, and the latest in cosmetic and restorative dentistry."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://uniworlddentalcare.com/" />
        <meta property="og:site_name" content="Uniworld Dental Care" />

        {/* Social Links */}
        <meta
          property="og:see_also"
          content="https://www.instagram.com/uniworlddentalcare/"
        />
        <meta
          property="og:see_also"
          content="https://www.facebook.com/uniworlddentalcare/"
        />

        {/* Facebook  */}
        <meta property="fb:app_id" content="#" />
        <meta property="fb:admins" content="https://www.facebook.com/uniworlddentalcare/" />

        {/* Instagram */}
        <meta name="instagram:title" content="Uniworld Dental Care" />
        <meta
          name="instagram:description"
          content="Uniworld Dental Care blog: dental tips, oral health advice, and the latest in cosmetic and restorative dentistry."
        />
        <meta name="instagram:site" content="uniworlddentalcare" />
      </Helmet>

      <div className="container-fluid p-0">
        {/* Banner Section */}
        <Banner bannerData={pageBannerData.blog} />

        {/* Blog Posts Section */}
        <section className="py-5">
          <div className="container d-flex flex-column align-items-center">
            {/* Blog Grid */}
            <div className="row d-md-flex col-12">
              {currentBlogs.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  className="col-12 col-md-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <NewsBlogCard blog={blog} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-5">
                <Pagination className="mb-0 gap-3 rounded-3 custom-green-pagination">
                  {renderPaginationItems()}
                </Pagination>
              </div>
            )}
          </div>
        </section>

        {/* Scrolling Info Section */}
        <ScrollingInfo />
      </div>
    </>
  );
};

export default Blog;
