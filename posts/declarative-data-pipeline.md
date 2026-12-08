---
title: Declarative Data Pipeline
date: 2025-05-31
summary: Data lineage is key to understand full situation. While often hard to get and difficult to maintain? It might not necessary be the case. In the article we will illustrate the idea and give conceptual solution of a declarative data pipeline.
image: /img/impretive-vs-declarative-narrow.png
old_paths:
  - /data/declarative-data-pipeline/
---

*You might be focusing on the wrong perspective if Data Lineage is Difficult to get*

![](/img/impretive-vs-declarative.png)

It’s not unusual to hear peers complaining data lineage is difficult to obtain. It is quite likely their processes, tools and ultimately their everyday work isn’t focused on the indefinite goal — data. Rather the focus is on something rather less important — the tasks, the process of manipulating the data. If this feels somewhat familiar to you, this article is for you. I will try to illustrate the importance of data lineage, focusing on data, and then demonstrate the reason why it becomes difficult when the focus shifts from where it should lie. I promise it’s worth the read.

**The remedy will be provided in the final paragraph**

Thoughtworks in their Technology Radar 2020 described trials on Declarative Data Pipeline. While I would argue even A La Mode and airflow-declarative just declarative of task but not data.

![](/img/thoughtwork-techradar.webp)

## Why Data Lineage is Important

In this information world, data is everywhere. The Economist published a story in 2017 titled, “The world’s most valuable resource is no longer oil, but data.” Since its publication, the topic has generated a great deal of discussion, and “Data is the new oil” has become a common refrain.

Data has certainly got immense value, while it has to be further refined, to reveal the real value, which Clive Humby makes a good point about.

> **Note:** “Data is the new oil. It’s valuable, but if unrefined it cannot really be used. It has to be changed into gas, plastic, chemicals, etc to create a valuable entity that drives profitable activity; so must data be broken down, analyzed for it to have value.”
> — Clive Humby

## Data Origin Certainty

Furthermore, data doesn’t always contain actual value. Data can be pure noise, and if not careful placing too much trust into data without properly scrutinizing it may turn out harmful. As an example, if you search for the value of a company you may end up with multiple suggestions and you have to decide which one to trust. 100M, 200M, 900M…? The main question you would and should ask is where the data is coming from. In other words, you are primarily interested in the lineage. Without the certainty of data origin, all the later work of processing data might be a complete waste of time.

## Data Processing Records

Understanding upstream data processing is like tracing to gossip. People are relying on past information they have gathered about data they are dependent on and are incredibly vulnerable to any changes upstream. Whenever there are changes upstream or downstream, any systems or processes lacking data lineage will depend on people telling other people — and your gossip trail is up and spinning… We can all guess how reliable the output will be.

## Data Product

At the end of the day Data has to be utilized by the business in order for it to have any value. Here trust and reliability are key to business buy-in. Without a track record of data origin and a traceable data processing, a big uncertainty will always render a mounting obstacle when working with business stakeholders. Without business buy-in, the data product will be most likely to tossed away.

In contrast, if the source of data is certain, and each and every single step is clear, the output will be most likely get business buy-in and then be utilized to generate real value.

## Why Data Lineage is Difficult

As mentioned in the ingress, if you hear someone saying data lineage is difficult to find, then most likely they are not focusing on the data. They focus on something rather less important — the process, the process of manipulating the data. This is commonly known as the imperative approach.

The procedure of data processing is certainly important, but the tasks aren’t the end goals we should first and foremost be caring about, are they?

Airflow, Luigi and kubeflow are three commonly used tools to build data pipelines. I would argue they are not designed centric on data, but on tasks. Here is why.

## Airflow

> **Note:** Apache Airflow is an open-source workflow management platform for data engineering pipelines. It started at Airbnb in October 2014 as a solution to manage the company’s increasingly complex workflows.

This is a diagram from Airflow Architecture Overview

It’s clearly every single step is Task, but not data. A group of tasks composed together shall be called a task pipeline, right?

Extracting out data lineage by extension is certainly possible. While it is not in the gene of airflow.

## Luigi

> Luigi is a Python module that helps you build complex pipelines of batch jobs. It handles dependency resolution, workflow management, visualization etc.

Luigi has a concept called Target, similar to data. Unfortunately, however, it’s still mainly composed by Task. Again, wouldn’t you rather call this a task pipeline, as opposed to a data pipeline?

![](/img/luigi-diagram.png)

## Kubeflow

> **Note:** The Kubeflow project is dedicated to making deployments of machine learning (ML) workflows on Kubernetes simple, portable and scalable.

Kubeflow is the youngest out of the three, and is steered more towards machine learning.

As the kubeflow diagram below states, the prevailing part of the content is around operators. It is again procedure oriented, not data oriented.

![](/img/kubeflow.webp)

> **Note:** I challenge you to find one tool out there that markets itself is business oriented data pipeline tool but isn’t in reality a task pipeline tool. Where is business oriented? Where is the data focus?!

## How to get Data Lineage Easily

As illustrated in the previous section, tools like Airflow, Luigi and Kubeflow are more focused on the procedure. Getting data lineage from all those procedures doesn’t come naturally.

## True Declarative Data Pipeline

In contrast, I propose we should have a tool with a truly data centric design. This would turn the main focus from the tasks and instead place them on the output we aim to obtain, the data. Then Data Lineage will materialize by design. It will simply become a natural by-product. Data lineage comes for free.

This is a simplified graph of a data pipeline I have designed for a client. Which is fully follow declarative data pipeline principle. The graph is by nature already a data lineage.

![](/img/a-real-declarative-pipeline.webp)

Declarative Data Pipeline I call it, as the name data pipeline has been muddled and regularly refers to what I consider task pipelines. Let’s summarize the main differences:

- Each box in the task pipeline is a task. It is a verb, for example, Training Model
- In the task pipeline, one task can generate 0, 1, or many datasets. It can even generate different number of datasets depending on the criteria.
- Each box in the declarative data pipeline is a dataset. A box is one, and only one dataset. It is always a noun, never be a verb, for example, Logistic Model
- A declarative data pipeline is in its nature a data lineage diagram.

## Next Step

One truly interesting use case for a declarative data pipeline, which I’ll share in an upcoming article, is the use of it to govern and keep cloud bills low. Are you up for hearing more about how and why?

Stay tuned for more. What challenges do you have when building a data pipeline? What do you think a true declarative data pipeline principle could help with?
