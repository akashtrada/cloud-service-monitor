import {useCallback, useEffect} from "react";
import {fetchServices} from "../../../../api/services.api";
import {DatePlus} from "../../../../base/plus/DatePlus";
import {TypeServiceCardItem} from "../../../../base/types/TypesService";
import {useAppDispatch, useAppSelector} from "../../../../store/hooks";
import {setLastUpdatedServiceTime} from "../../../../store/slices/homeSlice";
import {selectServicesError, selectServicesLoading, selectServicesOverview, setServicesError, setServicesLoading, setServicesOverview} from "../../../../store/slices/servicesSlice";
import type {AppDispatch} from "../../../../store/store";

async function fetchServicesFromApi(dispatch: AppDispatch, autoFetch?: boolean): Promise<void>
{
  dispatch(setServicesLoading(true));
  dispatch(setServicesError(null));
  try
  {
    const services: TypeServiceCardItem[] = await fetchServices();
    dispatch(setServicesOverview(services));
    dispatch(setLastUpdatedServiceTime(DatePlus.nowDate()));
  }
  catch(err)
  {
    dispatch(setServicesError("Failed to load services"));
  }
  finally
  {
    dispatch(setServicesLoading(false));
  }
}

export function useFetchServices(): (autoFetch?: boolean) => void
{
  const dispatch = useAppDispatch();
  return useCallback((autoFetch?: boolean) =>
  {
    fetchServicesFromApi(dispatch, autoFetch);
  }, [dispatch]);
}

export function useServicesLoader(): void
{
  const fetchSvcs = useFetchServices();

  useEffect(() =>
  {
    fetchSvcs();
  }, [fetchSvcs]);
}

export function useServicesOverview(): TypeServiceCardItem[]
{
  return useAppSelector(selectServicesOverview);
}

export function useServicesLoading(): boolean
{
  return useAppSelector(selectServicesLoading);
}

export function useServicesError(): string | null
{
  return useAppSelector(selectServicesError);
}