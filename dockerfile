FROM rethinkdb:2.4

EXPOSE 8080 28015 29015

CMD ["rethinkdb", "--bind", "all"]