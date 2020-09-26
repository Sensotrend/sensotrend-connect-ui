package com.sensotrend.spa;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Servlet implementation class SPAErrorHandler
 */
@WebServlet(
		description = "Returns the default page with HTTP status 200 OK when unknown resources are requested. To support arbitrary paths in SPA applications.",
		urlPatterns = { "/route" }
)
public class SPAErrorHandler extends HttpServlet {
	private static final long serialVersionUID = 1L;
	
	private final Logger logger = LogManager.getLogger(this.getClass());
	
	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		String originalRequest = (String) request.getAttribute("javax.servlet.error.request_uri");
		String resource = originalRequest;
		// We want to return 404 only for content we know should exist.
		// For instance, i18n can then fall back to other languages.
		// All other paths should get the index file, with status 200.
		// It is then up to the client to parse the route
		if ((originalRequest != null)
			&& ((originalRequest.indexOf("/locales/") >= 0)
			|| (originalRequest.indexOf("/static/") >= 0))) {
			// This is a resource we think should exist but does not.
			// Let's return the 404, to get this logged and handled.
			logger.info("Returning 404 for asset " + originalRequest + ".");
		} else {
			// This is not an asset, rather a specified route.
			// Let's return the index file, for the client to handle.
			
			resource = "/200.html";
			logger.info("Redirecting request for path " + originalRequest + " to " + resource);
			response.setStatus(200);
		}
        request.getRequestDispatcher(resource).forward(request, response);
	}
}
