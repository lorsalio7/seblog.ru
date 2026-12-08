---
title: "Download thumbnail from a YouTube video"
description: "This service will help you download a preview image from a YouTube video in various qualities."
tags: ["posts_en", "services_en"]
category: "services"
categoryText: "Services"
date: 2024-10-10
layout: "post.njk" # укажите ваш текущий layout из русского поста
permalink: en/posts/{{ page.fileSlug }}/
custom_scripts: "/js/app/video-preview.js"
custom_styles: "/css/app/download-preview-form.css"
---

<p>This service allows you to download the thumbnail image from any YouTube video in various quality options. This can be useful, for example, if you want to show a designer the style you’d like them to use when creating a thumbnail for your own video.</p>

<form class="download-preview-form" action="#">
  <div class="download-preview-form__row">
    <div class="download-preview-form__item">
      <label class="download-preview-form__label" for="id-video">ID video</label>
      <input class="download-preview-form__input" type="text" id="id-video" placeholder="Example: NbrKK7rwfPE">
    </div>
    <div class="download-preview-form__item">
      <label class="download-preview-form__label" for="quality-image">Image quality</label>
      <div class="download-preview-form__dropdown">
        <select class="download-preview-form__input download-preview-form__select" id="quality-image" name="quality-image">
          <option value="undefined">Select quality</option>
          <option value="maxresdefault">Maximum</option>
          <option value="hqdefault">High</option>
          <option value="mqdefault">Medium</option>
          <option value="sddefault">Low</option>
        </select>
      </div>
    </div>
  </div>
  <div class="download-preview-form__wrapper">
    <a class="download-preview-form__download-link" target="_blank">Download image</a>
  </div>
</form>
<p>Where can I get a video ID?:</p>
<div class="links-column">
  <p>The identifier can be easily obtained from the link to the video for example:</p><span class="inline-code block">https://www.youtube.com/watch?v=<span class="mark">NbrKK7rwfPE</span></span><span class="inline-code block">https://youtu.be/<span class="mark">NbrKK7rwfPE</span></span>
</div>
<p>Enter the identifier correctly, otherwise you will get an image like this:</p>
<img class="download-preview-image" src="/img/empty-yt-preview.svg" width="900" height="506" alt="Download thumbnail from a YouTube video">
