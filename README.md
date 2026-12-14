<a href="https://simplecomment.org/"><img src="img/simple-comment-logo.svg" alt="Simple Comment logo" height="72"></a>

# Simple Comment — Official Website

**[simplecomment.org](https://simplecomment.org/)**

The official website and live demonstration of [Simple Comment](https://github.com/rendall/simple-comment), a free, open-source commenting platform.

Your community. Your website. Your data.

## A working example

This website is itself an example of how to integrate Simple Comment into an ordinary website.

There is no frontend framework, package manager or build process required for this website. Just HTML, CSS and a remotely hosted Simple Comment widget.

The entire commenting integration consists of three HTML elements:

```html
<link rel="stylesheet"
      href="https://simple-comment.netlify.app/css/simple-comment-style.css">

<div id="simple-comment"></div>

<script type="module"
        src="https://simple-comment.netlify.app/js/simple-comment.js"></script>
```

The commenting application, authentication, moderation and database operations are handled by an independently deployed Simple Comment service.

The website supplies its own content and appearance. See [index.html](index.html) for the complete working example.

## Create your own

- [Simple Comment source code](https://github.com/rendall/simple-comment)
- [Installation guide](https://github.com/rendall/simple-comment/blob/master/docs/INSTALLATION.md)
- [Styling guide](https://github.com/rendall/simple-comment/blob/master/docs/STYLING.md)

## License

See [LICENSE](LICENSE).
