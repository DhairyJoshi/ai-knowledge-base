from django.contrib import admin
from django.urls import path
from search_api.views import SearchView, AddDocumentView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('search/', SearchView.as_view(), name='search'),
    path('add-document/', AddDocumentView.as_view(), name='add-document'),
]
